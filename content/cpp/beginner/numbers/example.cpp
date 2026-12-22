#include <iostream>

int main() {
    int guests = 12;
    double weight = 912.5;
    double backpack = 7.25;
    int height = 1'850;

    weight = weight + backpack;
    std::cout << "Guests: " << guests << "\n";
    std::cout << "Weight: " << weight << " kg" << "\n";
    std::cout << "Height: " << height << " m" << "\n";

    return 0;
}
