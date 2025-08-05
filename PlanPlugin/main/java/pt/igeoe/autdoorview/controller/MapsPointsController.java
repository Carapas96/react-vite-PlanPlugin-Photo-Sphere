package pt.igeoe.autdoorview.controller;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import pt.igeoe.autdoorview.model.MapsPointsModel;
import pt.igeoe.autdoorview.repository.MapsPointsInterface;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/streetview/map")
public class MapsPointsController {

    private final MapsPointsInterface repository;

    public MapsPointsController(MapsPointsInterface repository) {
        this.repository = repository;
    }

    //return all maps points
    @GetMapping
    public List<MapsPointsModel> getAllMapsPoints(){
        return repository.findAll();
    }

    //returns a specific point by id
    @GetMapping("/{id}")
    public MapsPointsModel getPoint(@PathVariable Long id){
        return repository.findById(id).orElseThrow();
    }

    // create new map point
    @PostMapping
    public MapsPointsModel postPoint(@RequestBody MapsPointsModel newPoint){
        return repository.save(newPoint);
    }

    //upload teste image for map point
    @PatchMapping("/{id}/uploadImage")
    public ResponseEntity<String> uploadImage(@PathVariable Long id, @RequestParam("uploadImage")MultipartFile file){

        Optional<MapsPointsModel> optionalMapsPointsModel = repository.findById(id);

        if(optionalMapsPointsModel.isEmpty()){
            return ResponseEntity.notFound().build();
        }

        MapsPointsModel mapsPoint = optionalMapsPointsModel.get();

            try{
                //take the original file name and add a randomUUID to save in DB
                String filename = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();

                //path to save images upload
                Path uploadPath = Paths.get("upload_images");
                //is not exist a specified path, this create one
                if(!Files.exists(uploadPath)){
                    Files.createDirectories(uploadPath);
                }

                Path filepath = uploadPath.resolve(filename);
                Files.copy(file.getInputStream(), filepath, StandardCopyOption.REPLACE_EXISTING);

                mapsPoint.setImageUrl(filename);
                repository.save(mapsPoint);

                return ResponseEntity.ok("success upload image " + filename);
            }catch (IOException e){
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error to save the image: " + e.getMessage());
            }
    }

    //return a specific image saved on static upload_images
    @GetMapping("/images/{fileName:.+}")
    public ResponseEntity<Resource> seeImageOnBroweser(@PathVariable String fileName){

        try{
            Path file = Paths.get("upload_images").resolve(fileName);
            Resource resource = new UrlResource(file.toUri());

            if( resource.exists()|| resource.isReadable()){

                String contentType = Files.probeContentType(file);

                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(contentType))
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; fileName=\"" + resource.getFilename() + "\"")
                        .body(resource);
            } else{
                return ResponseEntity.notFound().build();
            }

        } catch (IOException e){
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
