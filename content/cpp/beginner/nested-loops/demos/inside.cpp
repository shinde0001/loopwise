#include <iostream>

int main() {
    int checks = 0;

    for (int car = 1; car <= 2; car++) {
        for (int door = 1; door <= 3; door++) {
            checks++;
        }
    }
    std::cout << "Checks: " << checks << "\n";
    return 0;
}
