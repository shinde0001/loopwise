#include <iostream>
#include <string>

int main() {
    int car = 0;
    std::string remark = "";
    std::cin >> car;
    std::getline(std::cin >> std::ws, remark);
    std::cout << "Car " << car << "\n";
    std::cout << "Remark: [" << remark << "]\n";
    return 0;
}
