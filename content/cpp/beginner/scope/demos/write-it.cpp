#include <iostream>

void count_ride() {
    int rides = 0;
    rides = rides + 1;
    std::cout << "In the function: " << rides << "\n";
}

int main() {
    int rides = 0;
    count_ride();
    count_ride();
    count_ride();
    std::cout << "In main: " << rides << "\n";
    return 0;
}
