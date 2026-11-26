---
title: l1-两数之和
description: ""
date: 2026-11-26
updated: 2026-11-26
tags: []
aliases: []
order: 0
---

```c++
#include <iostream>
#include <algorithm>
#define max 10000+1
using namespace std;

int main(){
    int n ,target, num[max],num1[max];
    cin>>n>>target;
    int i=0;
    while(i<n){
        int abd; cin>>abd;
        num[i]=abd;num1[i]=num[i];
        i++;
    }
    sort(num1, num1+n);
    int left=0,right=n-1;
    while(true){
        if(num1[left]+num1[right]==target){
            for(int iz=0;iz<n;iz++){
                if(num[iz]==num1[left]){ cout<<iz<<" ";
                continue;}
                if(num[iz]==num1[right]) cout<<iz<<" ";
            }
            return 0;
        } 
        else if(num1[left]+num1[right]>target) right--;
            else left++;
    }
}
```
有考虑到是科软的目标所以纯c肯定不用哈希写了，于是乎这里选择了双指针遍历，其实二分也可以

太久不写了写的好烂啊
- - - 
- 补充sort函数 两个参数是迭代器
- 然后注意sort呢 当然纯c可以直接在算法里面去改
- 然后呢注意返回
