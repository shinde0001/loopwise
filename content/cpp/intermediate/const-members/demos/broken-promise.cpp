#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}

    void empty() {
        guests_ = 0;
    }
    int free_seats() const {
        empty();
        return seats_ - guests_;
    }

private:
    int seats_ = 0;
    int guests_ = 0;
};

int main() {
    Cabin c(8);
    std::cout << c.free_seats() << "\n";
    return 0;
}
