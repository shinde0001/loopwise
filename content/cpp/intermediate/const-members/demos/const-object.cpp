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

private:
    int seats_ = 0;
    int guests_ = 0;
};

int main() {
    const Cabin spare(8);
    spare.board(2);
    return 0;
}
