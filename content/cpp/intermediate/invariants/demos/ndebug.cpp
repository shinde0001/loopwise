#define NDEBUG
#include <cassert>
#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}

    bool board(int count) {
        if (count < 1 || guests_ + count > seats_) {
            return false;
        }
        guests_ += count;
        return true;
    }
    int guests() const {
        return guests_;
    }

private:
    int seats_ = 1;
    int guests_ = 0;
};

int main() {
    Cabin c(8);
    assert(c.board(2));
    std::cout << c.guests() << " guests\n";
    return 0;
}
