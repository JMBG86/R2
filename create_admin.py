#!/usr/bin/env python3
import psycopg2
import bcrypt
from datetime import datetime

# Connection string da Neon.tech
DATABASE_URL = "postgresql://neondb_owner:npg_gA8vIiNjbUa4@ep-tiny-grass-a2upo41r-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

def create_admin_user():
    try:
        # Conectar à base de dados
        conn = psycopg2.connect(DATABASE_URL)
        cursor = conn.cursor()
        
        print("🔗 Conectado à base de dados Neon.tech")
        
        # Dados do novo administrador
        username = "admin"
        email = "admin@recsistema.com"
        password = "admin123"
        role = "admin"
        
        # Hash da password
        password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        
        # Verificar se o utilizador já existe
        cursor.execute("SELECT id FROM \"user\" WHERE username = %s OR email = %s", (username, email))
        existing_user = cursor.fetchone()
        
        if existing_user:
            print(f"⚠️  Utilizador '{username}' já existe. A atualizar...")
            # Atualizar utilizador existente
            cursor.execute("""
                UPDATE \"user\" 
                SET password_hash = %s, role = %s, is_active = true, email = %s
                WHERE username = %s
            """, (password_hash, role, email, username))
        else:
            print(f"➕ A criar novo utilizador administrador '{username}'...")
            # Criar novo utilizador
            cursor.execute("""
                INSERT INTO \"user\" (username, email, password_hash, role, is_active, created_at)
                VALUES (%s, %s, %s, %s, %s, %s)
            """, (username, email, password_hash, role, True, datetime.now()))
        
        # Commit das alterações
        conn.commit()
        
        print("✅ Utilizador administrador criado/atualizado com sucesso!")
        print(f"📧 Username: {username}")
        print(f"🔑 Password: {password}")
        print(f"👤 Role: {role}")
        print(f"📧 Email: {email}")
        
        cursor.close()
        conn.close()
        
    except Exception as e:
        print(f"❌ Erro ao criar utilizador: {e}")

if __name__ == "__main__":
    create_admin_user()

