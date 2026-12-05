from enum import Enum

class file_Type(str, Enum):
    VIDEO = "video"
    IMG = "image"

FILE_NOT_FOUND = "Arquivo não encontrado"

class FileOrder(str, Enum):
    RECENT = "recent"
    OLDEST = "oldest"
    ALPHABETICAL = "alphabetical"
