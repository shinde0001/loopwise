#include <cassert>
#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {
        assert(valid());
    }

    bool board(int count) {
        if (count < 1 || guests_ + count > seats_) {
            return false;
        }
        guests_ += count;
        assert(valid());
        return true;
    }
    bool leave(int count) {
        if (count < 1 || count > guests_) {
            return false;
        }
        guests_ -= count;
        assert(valid());
        return true;
    }
    int guests() const {
        return guests_;
    }

private:
    bool valid() const {
        return seats_ >= 1 && guests_ >= 0 && guests_ <= seats_;
    }
    int seats_ = 1;
    int guests_ = 0;
};

int main() {
    Cabin c(8);
    c.board(5);
    c.leave(2);
    std::cout << c.guests() << " guests\n";
    return 0;
}
