package basics;

/**
 * Car
 */
public class Car {
  String brand;
  String model;
  int price;

  Car(String brand, String model, int price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
  }

  void displayDetails() {
    System.out.println("Brand: " + brand);
    System.out.println("Model: " + model);
    System.out.println("Price: " + price);
  }
  
}
