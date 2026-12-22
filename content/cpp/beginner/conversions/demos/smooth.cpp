#include <iomanip>
#include <iostream>

int main() {
    int total = 347;
    int guests = 5;
    double average = total / guests;

    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Average: " << average << "\n";
    return 0;
}
