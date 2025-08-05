package pt.igeoe.autdoorview.repository;

import pt.igeoe.autdoorview.model.MapsPointsModel;
import org.springframework.data.jpa.repository.JpaRepository;

// info sobre esta interface - interface de acesso a dados e a sua função principal é permitir ler, gravar, atualizar e apagar da tabela maps_points (nome defenido na class MapsPointsModel)

public interface MapsPointsInterface extends JpaRepository<MapsPointsModel, Long> {

}
