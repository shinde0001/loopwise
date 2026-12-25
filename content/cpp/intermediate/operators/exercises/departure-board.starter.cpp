#include <iostream>

int main() {
    int hour = 0;
    int minute = 0;
    while (std::cin >> hour >> minute) {
        std::cout << hour << ":" << minute << "\n";
    }
    return 0;
}
