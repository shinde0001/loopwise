#include <iomanip>
#include <iostream>

int main() {
    int guests = 0;
    int cars = 0;
    int sum = 0;

    while (std::cin >> guests && guests != -1) {
        cars++;
        sum += guests;
    }

    if (cars == 0) {
        std::cout << "No cars today\n";
    } else {
        double average = static_cast<double>(sum) / cars;
        std::cout << std::fixed << std::setprecision(1);
        std::cout << "Average: " << average << "\n";
    }
    return 0;
}
