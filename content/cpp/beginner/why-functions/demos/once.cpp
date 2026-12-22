#include <iostream>

void print_safety() {
    std::cout << "Keep the doors closed\n";
    std::cout << "Emergency: call 41\n";
}

int main() {
    std::cout << "Good morning\n";
    print_safety();
    std::cout << "First car: 8:00\n";
    std::cout << "Tickets are sold below\n";
    print_safety();
    std::cout << "Strong wind today\n";
    print_safety();
    return 0;
}
