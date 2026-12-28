#include <iostream>

enum class Decision { OneGate, SecondGate, Person };

Decision decide(float minutes) {
    if (minutes < 0 || minutes > 20) {
        return Decision::Person;
    }
    return minutes >= 8 ? Decision::SecondGate : Decision::OneGate;
}

int main() {
    float minutes = 0;
    std::cin >> minutes;
    switch (decide(minutes)) {
        case Decision::OneGate:
            std::cout << "one gate\n";
            break;
        case Decision::SecondGate:
            std::cout << "second gate\n";
            break;
        case Decision::Person:
            std::cout << "person\n";
            break;
    }
    return 0;
}
