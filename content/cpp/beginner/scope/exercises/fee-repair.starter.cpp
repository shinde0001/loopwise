#include <iostream>

int main() {
    int minutes = 0;
    std::cin >> minutes;
    if (minutes > 60) {
        int fee = 500;
    } else {
        int fee = 300;
    }
    std::cout << "Fee: " << fee << "\n";
    return 0;
}
