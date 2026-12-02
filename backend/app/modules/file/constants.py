from enum import Enum

class file_Type(str, Enum):
    VIDEO = "video"
    IMG = "image"

FILE_NOT_FOUND = "Arquivo não encontrado"
