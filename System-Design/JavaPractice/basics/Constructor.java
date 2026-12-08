package basics;

import java.util.Scanner;

public class Constructor {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    System.out.println("Enter Car brand name: ");
    String brand = sc.nextLine();

    System.out.println("Enter model name: ");
    String model = sc.nextLine();

    System.out.println("Enter price of the car: ");
    int price = sc.nextInt();

    Car c1 = new Car(brand, model, price);
    c1.displayDetails();

    sc.close();
  }
}
