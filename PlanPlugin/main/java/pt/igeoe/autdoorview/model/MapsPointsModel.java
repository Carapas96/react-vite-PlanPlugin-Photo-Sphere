package pt.igeoe.autdoorview.model;

import jakarta.persistence.*;

@Entity
@Table(name = "maps_points")
public class MapsPointsModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private double latitude;
    private double longitude;
    @Column(name = "image_url")
    private String imageUrl;
    private int heading;

    //todas a class devem ter um construtor padrão (obrigatório para JPA)
    public MapsPointsModel(){}

    public MapsPointsModel(long id, double latitude, double longitude, String imageUrl, int heading) {
        this.id = id;
        this.latitude = latitude;
        this.longitude = longitude;
        this.imageUrl = imageUrl;
        this.heading = heading;
    }



    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public double getLatitude() {
        return latitude;
    }

    public void setLatitude(double latitude) {
        this.latitude = latitude;
    }

    public double getLongitude() {
        return longitude;
    }

    public void setLongitude(double longitude) {
        this.longitude = longitude;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public int getHeading() {
        return heading;
    }

    public void setHeading(int heading) {
        this.heading = heading;
    }
}
