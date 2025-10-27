import {HaltestelleDto} from "../dto/HaltestelleDto";
import {Haltestelle} from "../model/Haltestelle";


export const mapDtoToModel = (dto: HaltestelleDto): Haltestelle => ({
    id: parseInt(dto.StopID),
    diva: parseInt(dto.DIVA),
    name: dto.StopText.trim(),
    gemeinde: dto.Municipality.trim(),
    longitude: parseFloat(dto.Longitude),
    latitude: parseFloat(dto.Latitude),
});

export const mapDtosToModels = (dtos: HaltestelleDto[]): Haltestelle[] =>
    dtos
        .map(mapDtoToModel)
        .filter(s =>
            s.name && s.name.trim() !== '' &&
            !isNaN(s.latitude) &&
            !isNaN(s.longitude)
        );
