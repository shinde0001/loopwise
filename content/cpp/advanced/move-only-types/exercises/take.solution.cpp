#include <iostream>
#include <string>
#include <utility>
#include <vector>

class GateKey {
public:
    GateKey() = default;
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
    GateKey hand;
    std::string order;
    int gate = 0;
    while (std::cin >> order) {
        if (order == "show") {
            std::cout << "board:";
            for (const GateKey& k : board) {
                std::cout << " " << k.gate();
            }
            std::cout << ", hand: " << hand.gate() << "\n";
            continue;
        }
        std::cin >> gate;
        if (order == "out") {
            board.emplace_back(gate);
        } else if (order == "take") {
            bool found = false;
            for (std::size_t i = 0; i < board.size(); ++i) {
                if (board[i].gate() == gate) {
                    hand = std::move(board[i]);
                    board.erase(board.begin() + static_cast<long>(i));
                    found = true;
                    break;
                }
            }
            if (!found) {
                std::cout << "no key for gate " << gate << "\n";
            }
        }
    }
    return 0;
}
