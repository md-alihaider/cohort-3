package basics;

public class ElectricityBillDiscount {
  public static void main(String[] args) {
    int unit = 350;

    if (unit <= 100) {
      System.out.println("No Discount");
    } else if (unit > 100 && unit <= 200) {
      System.out.println("5% Discount");
    } else if (unit > 200 && unit <= 300) {
      System.out.println("10% Discount");
    } else {
      System.out.println("15% Discount");
    }
  }
}
