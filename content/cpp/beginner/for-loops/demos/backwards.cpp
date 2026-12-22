#include <iostream>
#include <string>

int main() {
    std::string station = "SUMMIT";
    int last = static_cast<int>(station.size()) - 1;

    for (int i = last; i >= 0; i--) {
        std::cout << station[i];
    }
    std::cout << "\n";
    return 0;
}
