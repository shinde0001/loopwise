#include <iostream>
#include <string>

int main() {
    int wind = 72;

    if (wind >= 60) {
        std::string message = "Drive slowly";
    }

    std::cout << message << "\n";

    return 0;
}
