#include <iomanip>
#include <iostream>
#include <string>

int main() {
    std::string station = "";
    double weight = 0.0;
    std::cin >> station >> weight;

    std::cout << std::fixed << std::setprecision(1);
    std::cout << station << ":" << std::setw(9) << weight << " kg\n";
    return 0;
}
