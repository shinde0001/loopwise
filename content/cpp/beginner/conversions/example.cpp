#include <iomanip>
#include <iostream>
#include <string>

int main() {
    int total = 347;
    int guests = 5;
    double average = static_cast<double>(total) / guests;
    int whole = static_cast<int>(average);

    std::string typed = "80 kg";
    int bag = std::stoi(typed);
    std::string label = "Group of " + std::to_string(guests);

    std::cout << std::fixed << std::setprecision(1);
    std::cout << label << ": " << average << "\n";
    std::cout << "Without decimals: " << whole << "\n";
    std::cout << "With the bag: " << total + bag << "\n";
    return 0;
}
