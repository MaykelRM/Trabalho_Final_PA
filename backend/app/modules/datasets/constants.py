from enum import Enum

class License(str, Enum):
    MIT = "MIT"
    CC_BY = "CC-BY"
    CC_BY_NC = "CC-BY-NC"
    ACADEMIC = "ACADEMIC"
    PROPRIETARY = "PROPRIETARY"
    UNKNOWN = "UNKNOWN"

DATASET_NOT_FOUND = "Dataset não encontrado"

class DatasetOrder(str, Enum):
    RECENT = "recent"
    OLDEST = "oldest"
    ALPHABETICAL = "alphabetical"
