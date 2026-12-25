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

GateKey make_key(int gate) {
    GateKey k(gate);
    std::cout << "gate " << gate << ": key out\n";
    return k;
}

void hand_to_guard(GateKey key) {
    std::cout << "guard holds gate " << key.gate() << "\n";
}

int main() {
    std::vector<GateKey> board;
    board.push_back(make_key(1));
    board.push_back(make_key(2));
    GateKey spare = make_key(3);
    hand_to_guard(std::move(spare));
    for (const GateKey& k : board) {
        std::cout << "on the board: gate " << k.gate() << "\n";
    }
    return 0;
}
