import os
class Config:
    SECRET_KEY = "samplekey"
    MAX_CONTENT_LENGTH = 100 * 1024 * 1024
    UPLOAD_FOLDER= os.path.join(r'uploads')
    DB_NAME = "MasterDB"
    DB_USER = "postgres"
    DB_PASSWORD = "root"
    DB_HOST = "localhost"
    DB_PORT = "5432"
