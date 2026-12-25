#include <iostream>
#include <string>

class Vehicle {
public:
    virtual ~Vehicle() = default;
    virtual std::string name() const { return "vehicle"; }
};

class Cabin : public Vehicle {
public:
    // A small typo: the const is missing. Without override, nobody would notice.
    std::string name() override { return "cabin"; }
};

int main() {
    Cabin c;
    const Vehicle& v = c;
    std::cout << v.name() << "\n";
    return 0;
}
