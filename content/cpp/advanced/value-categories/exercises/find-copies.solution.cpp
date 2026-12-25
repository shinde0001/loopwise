#include <deque>
#include <iostream>
#include <string>

struct Ticket {
    std::string name_;
    explicit Ticket(std::string name) : name_(name) {}
    Ticket(const Ticket& other) : name_(other.name_) { std::cout << "copy of " << name_ << "\n"; }
    Ticket(Ticket&& other) : name_(std::move(other.name_)) { std::cout << "move of " << name_ << "\n"; }
};

class Archive {
public:
    void keep(const Ticket& t) {
        tickets_.push_back(t);
    }
    void keep(Ticket&& t) {
        tickets_.push_back(std::move(t));
    }
    void show() const {
        for (const Ticket& t : tickets_) {
            std::cout << "ticket " << t.name_ << "\n";
        }
    }

private:
    std::deque<Ticket> tickets_;
};

int main() {
    Archive archive;
    std::string order;
    std::string name;
    while (std::cin >> order) {
        if (order == "show") {
            archive.show();
            continue;
        }
        std::cin >> name;
        Ticket t(name);
        if (order == "keep") {
            archive.keep(t);
            std::cout << "desk keeps " << t.name_ << "\n";
        } else if (order == "send") {
            archive.keep(std::move(t));
        }
    }
    return 0;
}
