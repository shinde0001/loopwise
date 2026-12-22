#include <iostream>

int main() {
    int minutes = 0;
    std::cin >> minutes;
    int fee = 300;
    if (minutes > 60) {
        fee = 500;
    }
    std::cout << "Fee: " << fee << "\n";
    return 0;
}
