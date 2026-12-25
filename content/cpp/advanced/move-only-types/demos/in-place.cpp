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

int main() {
    std::vector<GateKey> board;
    GateKey key(7);
    board.push_back(std::move(key));
    board.emplace_back(8);
    for (const GateKey& k : board) {
        std::cout << "on the board: gate " << k.gate() << "\n";
    }
    std::cout << "key holds " << key.gate() << "\n";
    return 0;
}
