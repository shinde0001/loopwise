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

int search(const struct Node *root, int want, int *looks) {
    const struct Node *node = root;
    while (node != NULL) {
        (*looks)++;
        if (want == node->number) {
            return 1;
        }
        if (want < node->number) {
            node = node->left;
        } else {
            node = node->right;
        }
    }
    return 0;
}

int main(void) {
    int n;
    int q;
    scanf("%d", &n);
    struct Node *root = NULL;
    for (int i = 0; i < n; i++) {
        int number;
        scanf("%d", &number);
        root = insert(root, number);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int want;
        scanf("%d", &want);
        int looks = 0;
        int found = search(root, want, &looks);
        printf("%d: %s, looks: %d\n", want, found ? "found" : "not found", looks);
    }
    free_tree(root);
    return 0;
}
