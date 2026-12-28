#include <iostream>

int main() {
    int rates = 0;
    int epochs = 0;
    int sizes = 0;
    int seconds = 0;
    std::cin >> rates >> epochs >> sizes >> seconds;
    // Every value is tried together with every other one.
    int trainings = rates + epochs + sizes;
    std::cout << trainings << " trainings, " << trainings * seconds << " seconds\n";
    return 0;
}
