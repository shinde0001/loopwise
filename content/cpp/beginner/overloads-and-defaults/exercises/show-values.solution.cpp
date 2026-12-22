#include <iomanip>
#include <iostream>
#include <string>

void show(const std::string& label, int value) {
    std::cout << label << ": " << value << "\n";
}

void show(const std::string& label, double value) {
    std::cout << label << ": " << std::fixed << std::setprecision(1) << value << "\n";
}

int main() {
    int guests = 0;
    double wind = 0.0;
    std::cin >> guests >> wind;
    show("Guests", guests);
    show("Wind", wind);
    return 0;
}
