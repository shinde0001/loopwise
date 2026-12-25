#include <iostream>
#include <string>
#include <utility>
#include <vector>

class GateKey {
public:
    explicit GateKey(int gate) : gate_(gate) {}
    ~GateKey() {
        give_back();
    }
    GateKey(const GateKey&) = delete;
    GateKey& operator=(const GateKey&) = delete;
    GateKey(GateKey&& other) noexcept : gate_(std::exchange(other.gate_, 0)) {}
    GateKey& operator=(GateKey&& other) noexcept {
        if (this != &other) {
            give_back();
            gate_ = std::exchange(other.gate_, 0);
        }
        return *this;
    }
    int gate() const {
        return gate_;
    }

private:
    void give_back() {
        if (gate_ != 0) {
            std::cout << "gate " << gate_ << ": key back\n";
        }
    }
    int gate_ = 0;
};

GateKey open_gate(int gate) {
    std::cout << "gate " << gate << ": key out\n";
    return GateKey(gate);
}

int main() {
    std::vector<GateKey> board;
    board.push_back(open_gate(5));
    GateKey mine = open_gate(6);
    board.push_back(std::move(mine));
    std::cout << board.size() << " keys on the board, mine holds " << mine.gate() << "\n";
    return 0;
}
