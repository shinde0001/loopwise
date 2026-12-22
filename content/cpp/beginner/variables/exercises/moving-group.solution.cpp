#include <iostream>

int main() {
    int car_one = 38;
    int car_two = 14;
    int group = 11;
    car_one = car_one - group;
    car_two = car_two + group;
    std::cout << "Car 1: " << car_one << "\n";
    std::cout << "Car 2: " << car_two << "\n";
    std::cout << "Together: " << car_one + car_two << "\n";

    return 0;
}
