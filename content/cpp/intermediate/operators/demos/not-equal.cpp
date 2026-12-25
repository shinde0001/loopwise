#include <iostream>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    bool operator==(const Cabin& other) const {
        return number_ == other.number_ && seats_ == other.seats_;
    }

private:
    int number_ = 0;
    int seats_ = 1;
};

int main() {
    Cabin a(4, 40);
    Cabin b(4, 8);
    std::cout << (a == b) << (a != b) << "\n";
    return 0;
}
