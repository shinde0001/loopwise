#include <iostream>

template <typename T>
int speed_of(const T& car) {
    return car.speed();
}

int main() {
    std::cout << "The program runs\n";
    return 0;
}
