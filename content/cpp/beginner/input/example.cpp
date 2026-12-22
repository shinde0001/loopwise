#include <iostream>
#include <string>

int main() {
    int guests = 0;
    double weight = 0.0;
    std::string driver = "";

    std::cout << "How many guests? ";
    std::cin >> guests;
    std::cout << "Weight in kg? ";
    std::cin >> weight;
    std::cout << "First name of the driver? ";
    std::cin >> driver;

    std::cout << "\n" << driver << " takes " << guests << " guests, " << weight << " kg\n";
    return 0;
}
