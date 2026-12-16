#include <stdio.h>
#include <stdlib.h>

struct Node {
    int number;
    struct Node *left;
    struct Node *right;
};

struct Node *insert(struct Node *root, int number) {
    if (root == NULL) {
        struct Node *node = malloc(sizeof *node);
        if (node == NULL) {
            return NULL;
        }
        node->number = number;
        node->left = NULL;
        node->right = NULL;
        return node;
    }
    if (number < root->number) {
        root->left = insert(root->left, number);
    } else if (number > root->number) {
        root->right = insert(root->right, number);
    }
    return root;
}

void free_tree(struct Node *root) {
    if (root == NULL) {
        return;
    }
    free_tree(root->left);
    free_tree(root->right);
    free(root);
}

int visited = 0;

// Prints the numbers from low to high, in increasing order. Counts every node that this function looks at.
void report(const struct Node *root, int low, int high) {
    if (root == NULL) {
        return;
    }
    visited++;
    report(root->left, low, high);
    if (root->number >= low && root->number <= high) {
        printf("%d ", root->number);
    }
    report(root->right, low, high);
}

int main(void) {
    int n;
    int low;
    int high;
    scanf("%d", &n);
    struct Node *root = NULL;
    for (int i = 0; i < n; i++) {
        int number;
        scanf("%d", &number);
        root = insert(root, number);
    }
    scanf("%d %d", &low, &high);
    report(root, low, high);
    printf("\nVisited: %d\n", visited);
    free_tree(root);
    return 0;
}
