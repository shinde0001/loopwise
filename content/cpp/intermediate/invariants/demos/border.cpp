#include <cassert>
#include <iostream>
#include <vector>

bool valid_seats(int seats) {
    return seats >= 1 && seats <= 60;
}

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {
        assert(valid_seats(seats_));
    }
    int seats() const {
        return seats_;
    }

private:
    int seats_ = 1;
};

int main() {
    std::vector<Cabin> cabins;
    for (int seats : {8, 0, 40, 75}) {
        if (valid_seats(seats)) {
            cabins.push_back(Cabin(seats));
        } else {
            std::cout << "Not a cabin: " << seats << " seats\n";
        }
    }
    std::cout << cabins.size() << " cabins\n";
    return 0;
}
