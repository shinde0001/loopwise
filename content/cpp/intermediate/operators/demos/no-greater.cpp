#include <iostream>

class Cabin {
public:
    explicit Cabin(int number) : number_(number) {}

    bool operator<(const Cabin& other) const {
        return number_ < other.number_;
    }

private:
    int number_ = 0;
};

int main() {
    Cabin a(4);
    Cabin b(7);
    std::cout << (b > a) << "\n";
    return 0;
}
