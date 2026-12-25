#include <iostream>

class Cabin {
    bool board(int count) {
        guests_ += count;
        return true;
    }
    int guests_ = 0;
};

int main() {
    Cabin c;
    c.board(2);
    return 0;
}
