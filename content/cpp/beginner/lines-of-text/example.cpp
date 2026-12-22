#include <iostream>
#include <string>

int main() {
    int car = 0;
    std::string driver = "";
    std::string remark = "";

    std::cout << "Car? ";
    std::cin >> car;
    std::cout << "Full name of the driver? ";
    std::getline(std::cin >> std::ws, driver);
    std::cout << "Remark? ";
    std::getline(std::cin, remark);

    std::cout << "\nCar " << car << ", " << driver << "\n";
    std::cout << "Remark: " << remark << "\n";
    return 0;
}
