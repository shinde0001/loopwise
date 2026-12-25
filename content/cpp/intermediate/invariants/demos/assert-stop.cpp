#include <cassert>
#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {
        assert(seats_ >= 1);
    }
    int seats() const {
        return seats_;
    }

private:
    int seats_ = 1;
};

int main() {
    Cabin good(8);
    std::cout << good.seats() << " seats\n";
    Cabin bad(0);
    std::cout << bad.seats() << " seats\n";
    return 0;
}
