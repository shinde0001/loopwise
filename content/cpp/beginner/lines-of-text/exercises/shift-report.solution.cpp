#include <iomanip>
#include <iostream>
#include <string>

int main() {
    std::string name = "";
    int cars = 0;
    double wind = 0.0;
    std::string remark = "";

    std::getline(std::cin, name);
    std::cin >> cars >> wind;
    std::getline(std::cin >> std::ws, remark);

    std::cout << "Shift:  " << name << "\n";
    std::cout << "Cars:   " << cars << "\n";
    std::cout << "Wind:   " << std::fixed << std::setprecision(1) << wind << " m/s\n";
    std::cout << "Remark: " << remark << "\n";
    return 0;
}
