#include <iostream>
#include <string>

void put(const std::string& s) {
    std::cout << "copy: " << s << "\n";
}
void put(std::string&& s) {
    std::cout << "take: " << s << "\n";
}

std::string make_word() {
    return "wind";
}

int main() {
    std::string word = "snow";
    put(word);
    put(make_word());
    put(word + "fall");
    put(std::move(word));
    return 0;
}
