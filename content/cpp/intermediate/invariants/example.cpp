#include <cassert>
#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {
        assert(seats_ >= 1);
    }

    bool board(int count) {
        if (count < 1 || guests_ + count > seats_) {
            return false;
        }
        guests_ += count;
        return true;
    }
    bool refit(int seats) {
        if (seats < 1 || seats < guests_) {
            return false;
        }
        seats_ = seats;
        return true;
    }
    int free_seats() const {
        return seats_ - guests_;
    }

private:
    int seats_ = 1;
    int guests_ = 0;
};

int main() {
    Cabin c(12);
    c.board(12);
    if (!c.refit(8)) {
        std::cout << "Refit refused: " << c.free_seats() << " free\n";
    }
    return 0;
}
