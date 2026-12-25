#include <iostream>
#include <string>

class Cabin {
public:
    Cabin(int number, int guests) : number_(number), guests_(guests) {}
    Cabin(const Cabin& other) : number_(other.number_) {}
    int guests() const { return guests_; }

private:
    int number_;
    int guests_ = 0;
};

int main() {
    Cabin c4(4, 12);
    Cabin spare = c4;
    std::cout << "c4: " << c4.guests() << ", spare: " << spare.guests() << "\n";
    return 0;
}
