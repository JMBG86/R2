#!/usr/bin/env python3
import psycopg2
import os
from urllib.parse import urlparse

# Connection string da Neon.tech
DATABASE_URL = "postgresql://neondb_owner:npg_gA8vIiNjbUa4@ep-tiny-grass-a2upo41r-pooler.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

def analyze_database():
    try:
        # Conectar à base de dados
        conn = psycopg2.connect(DATABASE_URL)
        cursor = conn.cursor()
        
        print("🔗 Conectado à base de dados Neon.tech com sucesso!")
        print("=" * 60)
        
        # Listar todas as tabelas
        cursor.execute("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
            ORDER BY table_name;
        """)
        
        tables = cursor.fetchall()
        print(f"📊 Tabelas encontradas ({len(tables)}):")
        for table in tables:
            print(f"  - {table[0]}")
        
        print("\n" + "=" * 60)
        
        # Analisar estrutura de cada tabela
        for table in tables:
            table_name = table[0]
            print(f"\n🔍 Estrutura da tabela '{table_name}':")
            
            # Obter colunas
            cursor.execute("""
                SELECT column_name, data_type, is_nullable, column_default
                FROM information_schema.columns 
                WHERE table_name = %s AND table_schema = 'public'
                ORDER BY ordinal_position;
            """, (table_name,))
            
            columns = cursor.fetchall()
            for col in columns:
                nullable = "NULL" if col[2] == "YES" else "NOT NULL"
                default = f" DEFAULT {col[3]}" if col[3] else ""
                print(f"  - {col[0]}: {col[1]} {nullable}{default}")
            
            # Contar registos
            cursor.execute(f"SELECT COUNT(*) FROM {table_name};")
            count = cursor.fetchone()[0]
            print(f"  📈 Registos: {count}")
            
            # Mostrar alguns dados de exemplo (se existirem)
            if count > 0:
                cursor.execute(f"SELECT * FROM {table_name} LIMIT 3;")
                sample_data = cursor.fetchall()
                print(f"  📋 Dados de exemplo:")
                for i, row in enumerate(sample_data, 1):
                    print(f"    {i}: {row}")
        
        print("\n" + "=" * 60)
        print("✅ Análise da base de dados concluída!")
        
        cursor.close()
        conn.close()
        
    except Exception as e:
        print(f"❌ Erro ao conectar à base de dados: {e}")

if __name__ == "__main__":
    analyze_database()

