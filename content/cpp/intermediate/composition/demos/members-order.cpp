#include <iostream>

class Heater {
public:
    Heater() { std::cout << "Heater: made\n"; }
    ~Heater() { std::cout << "Heater: gone\n"; }
};

class Door {
public:
    Door() { std::cout << "Door: made\n"; }
    ~Door() { std::cout << "Door: gone\n"; }
};

class Cabin {
public:
    Cabin() { std::cout << "Cabin: made\n"; }
    ~Cabin() { std::cout << "Cabin: gone\n"; }

private:
    Heater heater_;
    Door door_;
};

int main() {
    Cabin c;
    std::cout << "running\n";
    return 0;
}
