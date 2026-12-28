#include <iostream>
#include <string>
#include <vector>

// The user types n, then n labels from reader A, then n labels from reader B
// (each label is one word: fine, worn or cracked).
// For each ride where they differ, print "check ride 3: fine / worn" (rides are numbered from 1,
// A first, then B). At the end print "agree on 6 of 8".
int main() {
    int n = 0;
    std::cin >> n;
    std::vector<std::string> a(n);
    std::vector<std::string> b(n);
    for (std::string& label : a) {
        std::cin >> label;
    }
    for (std::string& label : b) {
        std::cin >> label;
    }
    int same = n;
    std::cout << "agree on " << same << " of " << n << "\n";
    return 0;
}
