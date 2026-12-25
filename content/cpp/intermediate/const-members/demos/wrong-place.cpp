#include <iostream>

class Cabin {
public:
    explicit Cabin(int number) : number_(number) {}

    const int number() {
        return number_;
    }

private:
    int number_ = 0;
};

void report(const Cabin& c) {
    std::cout << "Cabin " << c.number() << "\n";
}

int main() {
    Cabin c(4);
    report(c);
    return 0;
}
