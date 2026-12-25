#include <iostream>
#include <memory>

class Brake {
public:
    bool tested() const { return true; }
};

class Cabin {
public:
    explicit Cabin(int number) : number_(number), brake_(std::make_unique<Brake>()) {}
    int number() const { return number_; }

private:
    int number_;
    std::unique_ptr<Brake> brake_;
};

int main() {
    Cabin c4(4);
    Cabin spare = c4;
    std::cout << spare.number() << "\n";
    return 0;
}
