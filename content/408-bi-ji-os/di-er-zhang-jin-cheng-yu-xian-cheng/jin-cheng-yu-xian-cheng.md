---
title: 进程与线程
description: ""
date: 2026-10-14
updated: 2026-12-04
tags: []
aliases: []
order: 0
---

# 进程与线程

- 进程
    
    - ![c9897334b2a69c3e1d489bd81bc11b2b.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-a1df5f4df2152d7fb94c6b7f8c00713ed4c6eb4872dcd6a0ac1f543ac3fe7124.png)
        
    - ![0ee63955a128df70757daabd21424b42.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-58458f03a14dcf60656f7e97c71bd517155745cc5dc1047c94f265f714f50925.png)
        
- 进程的组成
    
    - ![2109fc7ad894d32b8903a9386406c16e.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-c4ed2a0b1a2b8af5b33a3a050d335d8fe053959ab073120f1219f9427b5f9ff0.png)
		- 进程控制块PCB
		  - 进程执行时，系统通过PCB查出状态以及优先级，要根据PCB的信息保存CPU状态信息，总之就是做什么事情都需要PCB 类似于同步通信断电保存and so on
		  - PCB需要组织起来，常用的诅咒方法有连接方式和索引方式两种
			  - 链接方式：也就是将同一状态的PCB连接成一个队列，也可以把处于阻塞的PCB按照阻塞原因放到不同的队列里面
			-  索引方式，把同一状态的进程组织在一章索引表里面去，索引表的项指向PCB
			  
			- 简单叙述一下 PCB 包括什么内容，大概有：

				1. 进程标识符
				2. 用户标识符
				3. 进程状态
				4. 进程优先级代码
				5. 入口地址
				6. 程序的外层地址
				7. 进入内存的时间
				8. CPU 占用时间
				9. 信号量的使用
				10. 代码段指针
				11. 数据段指针
				12. 堆栈段指针
				13. 文件描述符
				14. 键盘鼠标
				15. 通用寄存器值
				16. 地址寄存器值
				17. 控制寄存器值
				18. 标志寄存器值
				19. 状态字
			  
		- 程序段
		  - 也就是被调度程序调度到CPU执行的代码段
		   
		- 数据段已经很详细了
- 进程的特征
    > 此处并不重要所以无需背诵仅需理解
    - ![7b6b626615cb7bc4a0dd9b82b6d9612c.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-646085a4d9d5366e1d1524cabd66a61fb6d63a7ba62eb7718697e9b85c41ba57.png)
- 进程的内存映像
    
    - ![67a257d11e14230f26cd0a043ba028c4.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-d3952620502246d662d1941d9e2d49404bd57c861f05ffff2cecfafccada11eb.png)
- 进程的状态
    
    - 创建态
		- 对于创建态来说步骤如下
			- 首先申请一个PCB，然后填写用于控制和管理进程信息，分配资源，最后插入就绪序列转化成就绪态
    - 就绪态![6045ad0fbecb318993777faab921db8d.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-24bab3ea3e689a65ca4f1625d439bce52bd949e7e93f6f747d04062431462de8.png)
		- 获得CPU就马上启动，并且多个就绪态进程会排成一个就绪队列|FIFO规则？
    - 运行态![e349e2237c803909179013c11e218271.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-79ea7830095e800a65b9ffbee777b39e9ae8444324603bedb4df6d8602ac0e89.png)
		- 就是正在运行的进程，有多少个CPU就最多并行多少个进程？是max的原因应该是一个进程可以占据多个CPU
    - 阻塞态![8001e402bc2ef2f696cf143fe435ace0.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-38853e325c1f2b876246f29df86d622991c0ca8ae662f12ee9e9c2d6ed19bb7f.png)
		- 也叫做等待态，很像join() 等待某个资源 or IO完，即使CPU空闲也不可以工作，同样的，可以根据不同阻塞原因组成多个队列
    - 终止态![431503874bdd9636f5929b3bd548e58e.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-80d74f0f3d76eb0bd81ddeb392ce8f082208159939e3357dbe38cf4829cc4d45.png)
		- OS先设置终止态然后回收资源and so on.
    - 一条流程![e3d9a7f67fae11f29b4cccaa51d54918.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b51efc07ace644b76982fa2266f31bfa7f8dce9e2daf95bd8ebcf8532932ec1f.png)
    - 进程状态保存![3bdb8a9730bdf12c8bb12e887f1d408a.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-3928e5f0bf9a997358bbc5ecf2274935d81e5884df32e58cbef6f4f68f698fd6.png)
    - PCB组织 链接的方式![87a204b448b6725ef2661f7e8bb8aa69.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-c1f6c98c19da70e76be62ae718a69b1e49861f91435e3ea989619d798e9f6e5f.png)前面讲过的
- 进程控制：实现对状态转换的管理
    
    - 原语![52b3fd7853477606518684a9ec3859c2.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-ba780c0822f42259c6feee19c91afd1d9d5e4b8c30a0e22aee7982e21c58c562.png)
        - 如何实现原子性
            - ![56dea311a8ba78e2cc141d44e5e14663.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e4b438c5f61683a391aff45f248d072781909b2716651b6e90c831e857629ce5.png)通过开关中断
        - 创建原语
            - ![643722b1f202861f1b61f91d8140fb4c.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b42d3ba06f7377d6cfe772322510e78edecbfff08ec16b133e9373397b354da3.png)
            - 引发原因![709bf49533ca2b86e25f04cdc311f1af.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-168253a2154711290fa16a8bb71f96c1f49e0eae69df04d0caf20da175120224.png)
        - 撤销原语
            - ![c00b1b7526eee489d00656fe21925277.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-794d721d3e5c2e8172258403f29075bb9a64e92f90ba25bf68a950879acdd0fb.png)
			  1. 根据进程的标识符，找到PCB读出进程状态
				2. 同图
				3. 如果要是有子孙进程的话终止
				4. 后续无需解释   
        - 终止的条件
            - ![95665c5295eb88d1c69f989da0dff44c.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-c94c333da0019df5425e460a3b3de824bac1b98a4abf52fcf6e6c2e9a446961a.png)
			- 正常结束就是任务已经完成，异常结束就是发生了异常事件，外界干预就是程序外界请求导致的运行终止
        - 进程的阻塞和唤醒
            - ![ffb537ff5ab2593ddc83c60a94813c38.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-ce92a060c94aab63e91026797481e499acfcce706673bd85518d1828e01bf7e4.png)
			- 注意阻塞原语也就是BLock原语和唤醒Wakeup原语是完全相反的，也就是必须阻塞和唤醒搭配出现，否则会无限阻塞
        - 切换原语
            - ![0e90cbf326be77b4cd268a6843ad8d52.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-22df73bc87805e9965d0349442d1b3f57987b42b1aa52d0e8c51cd165acd1eec.png)
    - 进程的通信
	  >值得一提的是我在https://xin1230032197.github.io/ai-infra/ru-men-zhun-bei/di-yi-zhang-bian-cheng-yu-yan-ji-chu 有写到queue and pipe and manager都属于进程通信方法呢
        - 两个进程之间的通信
            - 因为进程拥有的空间独立 所以需要OS支持
        - 共享存储
            - ![38dc9d3d3c83923ab04ee6f0348db161.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-8e24d58679a1f158c7793f59eb8befdc7018bf3a7b20fadf1a466ad2a9c66813.png)
            - 分为两种共享存储空间
                - ![417a27dccecdccc8f6a535f15446d8b0.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-db0ce102e193ec124de8b09f01e6be1fc5695ab908cc7bd2d3f5ed60079315ec.png)
				- 低级的就是数据结构高级的就是储存区。需要注意进程运行的时候一般不可以访问其他进程的空间，想让两个进程同时访问的话需要特殊的接口，当然线程是自带共享的
        - 消息传递
			- 好处是隐藏了通信实现细节，使得通信过程对用户透明，简化了通信程序的设计，最广泛的目前是，同时微内核和雾浮起就用了，而且支持多CPU 分布式和计算机网络。
            - ![f858f136b985966fbb6a24f834e9644f.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-11238cd5bf2dd211e3c9db20b5fb309944a03536de50ea9210e423d578efac92.png)
				- 简单来说就是进程发送信息进入消息队列，这里其实可以参考一下 send receive ai infra入门初步编程基础python并发多进程部分，
			
        - 间接消息传递
            - ![22b484507848f0c8bec881233aa6643b.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-40755758975ba7bec1cba91488b18860d63be11676af0d3065364396cc333ddc.png)
				- 类似于信箱，比如说Queue进程队列
        - 管道通信
            - ![1b6f54622216529b1f62bebe6a871e83.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-974352293efbc5ff73afac3f886e6105dc5c476c7c53acbe777e9f966c2dc4c7.png)
            - ![48fca2b2c8a6105098ecda1bf2465a61.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-abc91a03db3342cebd61462fe0926222d0c9355e202f4b1242504e2aafb2ba3b.png)
			- pipe文件 multiprocessing.Pipe()
			- 只要管道不满就可以一直写 只要管道不空就可以一直读
			- 保证三种效果
				 - 互斥，一个进程对管道进行R/D操作的时候，其他进程必须wait()
				 - 同步，写阻塞必须取出才能唤醒，读阻塞必须写入才可以唤醒
				 - 确定双方存在
					 
			- 那么是不是必须要单对单呢，实际上py多进程里是这样的
    - 信号
        - 作用![01ba883488ca1a979d094d756a1d30ec.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-9333ec5c7bd71f15ea15f68c721b9268405853d03a9d0f6ca34bb0a8a4a4a60c.png)
        - 实现原理
            - ![4448f82b7c142cd82463682c37c19255.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-f8adc7617503c4ac17539e81e08108fb3dd0c52b7228da252450c4221010c6bd.png)
			- 比如给进程发一个信号，对应的位变成1，一旦被处理就把对应的位变成0，同时如果被阻塞信号对应的位位1的话，那么将会忽略
            - 信号处理
                - ![e1f2680f2f623a03be9ba684b7501566.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-9b667d301acf33ca0005ffcdfcdc5a09113e358010e243893b4c38d8abbc5e1c.png)
                - ![ac31c65c257a40b8fbd5b7f9d80af223.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-5d38e6eab34569c8811c27eacd726d8881615a59b69346c2745f5601241e26e5.png)
            - 信号和异常的关系
                - ![b313b09df278459e7564750667c86b25.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-de15c22224db4af9a9d58642ca67a4bdd7cbe9218e490b49647cbdf6ad1d7d32.png)
     - 线程
       - 概念
         - ![3bb0ad6ac4c1a284bed096b61067479d.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-80aab4418a081a916fe1b82e53093e6c5bb41bb756e1454ed130d1e06945280e.png)
		 - 对于一个线程来说，它是由线程 ID、程序计数器、寄存器集合和堆栈组成的
       - 属性
          - ![6d35ac197f03f295f3eda2f1cfa16077.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b016dc98b4e8ddbfb2921cb55fd6fcd4f5490c77bd110ffeeeb525004f5eaebf.png)
		    - 对于系统开销来说，创建或者撤销一个进程，操作系统付出的开销是要远大于线程的。
			- 不同的线程可以并发
       - 线程实现
         - 用户级线程
	        - ![4fd67d7fb9f8d802d2b9737375018b3c.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-823136e50ca681b85e4bd72867d2ff53f534bd0f388907584d21f238d7a53f1e.png)
	         - ![f231d9e3158075d8e356793033c20e56.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-cf1495cd4b86ca30fe071cad92d4e20749222182def58da1631abde2b6dcb821.png)
			  - 补充优点：调度算法可以是进程专用的，不同的进程可以根据线程的需要选择不同的调度算法
					   
			- 补充优点：用户及线程的实现和 OS 完全无关，是用户程序的一部分
			- 缺点：
				1. 当线程执行一个系统调用进入内核态阻塞的时候，其他的线程也被阻塞。
				1. 不能发挥多CPU的优势，一个进程只能对应一个CPU。
         - 内核级线程
            - ![e15fb8d100296a3d0ea035d1319d30fa.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-c7a07de0e3e1ea27d99e0b76119956ab4ade13fd7d5491d30ee797ea70ff1ad1.png)
			   
			-  组合方式
				  -  组合方式就是允许用户程序建立、调度和管理用户级线程，实际上就是可以根据进程的特点，自由选择用户级方式和内核级方式
					  
			-  线程库：为程序员提供创建和管理线程的API，实现方法有两种：
				1. 在用户空间内提供一个没有内核支持的库。这种库的话，就不需要调度OS
				1. 实现由OS直接支持的一个内核级的库。这个库的话，开销就会更大一些，因为涉及内核，需要OS啊
				- 这里用户级线程就有用到

    - 多线程模型
		- 一对一
	      - ![2ee7852b3a3d82519228fedb0052e305.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-8f46c5b927b9840cf7ea2ec9218e16cb8c51678db68d019a39664e73d0226cd4.png)
        - 多对一
          - ![d5b9fd86a63d3077cc9065109ff2298a.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-2f8af154980c4801b56224a7b127f45cb5d861724266c512dfab37a1ff3a3331.png)
         - 多对多
            - ![0e8d321f73958a10238b4f4103583934.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e7fe7ecc68b84138ad9c3d1fc9c07cebfbf358b7add67cd7de5d018390cf852c.png)
				
		- 

   - 线程的状态与转换
      - ![7840b839e35fc05a66c4a576c2d87b55.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-0e71be35b841b1a5f98ee88489a57a498103d7386ac81dca3738d858a3ee581d.png)
   - 线程的组织与控制
      - ![c721189eb9f4eb9b95d548e34db489fe.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-cbf07e7d8ed94e638b9320a633882878a8810fc4f1321e6a4926803a8e8a2d78.png)
		- 调度用户程序启动的时候，一般由一个初始化线程（命名的线程）执行，它的功能就是创造新的线程。创造新线程的时候需要用一个线程创造函数，并且提供对应的参数，这些参数大部分就是线程控制块的内容
		- 对于线程的终止来说，线程终止之后并不立刻释放它所占有的资源。只有当进程中的其他线程执行了分离函数之后，被终止的线程才与资源分离，并释放资源。
		- 被终止但未释放资源的线程，仍然可以由其他线程调用，以使被终止的线程重新恢复运行。
			
- - - 


## 调度
- 
    - 所谓调度，就是选择进程去交给CPU分配运行
    - 高级调度
        - 作业：一个具体的业务
        - ![9afabc4fa32d963ef820ab63d433121e.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-a2ac15e33f7a5e6d9d33f6aff698efca12f0c6c59dd0fc1e9ba7143769f5afa2.png)
    - 低级调度
        - ![0c6262867807b041df1e1a39b2ffae76.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-3871c3d24a6426c59407093e0cb68930eabc8918a1e2651bebca3acb4bea51c7.png)
    - 中级调度
        - ![44ae8d9889370b9538505d3462cb9b82.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-754bb320c31d4fa7909ebe55ed2fb99c17563eb5a6373d977477fc71903948cf.png)
    - 三调度对比
        - ![cf966ba3258c073973802b75c0fb7931.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-ee4f88edd8ebc54474de07694dfcb20d6873506964a6999f25f799eb399ca997.png)
		- 作业调度是为了进程活动做准备，中级调度是为了提高内存的利用率。作业调度次数少，中级调度次数略多，进程调度频率最高。进程调度是最基本的，不可或缺。
- 七状态模型
    
    - ![6187923043ec3fd76a11f02d6962a5a2.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-f45c012db56b79b1c3e81657bb74902d647fdc3be2c2268a21d90c404a0f765f.png)
- 进程调度的时机 切换和方式
    
    - 时机
        - ![e7b37dfb6124cfb9de128e60c30eef26.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-98a35ab8421af5c1f8c7c9d280b85d6cfdc4d107c47ac21e98fe38d67d121321.png)
		- 创建新进程后，父进程和子进程都处于就绪态，调度算法去选择哪一个进程先执行
		- 进程正常结束或异常终止后，上就绪进程，如果没有就绪进程，就运行一个系统提供的闲逛进程
		- 当前进程因为IO请求阻塞，选择其他进程运行
		- IO设备准备结束后发出IO中断，原本的IO阻塞态变成就绪态。这时需要决定是让新的就绪进程投入运行，还是让中断发生时运行的进程继续执行。
		- 当有更高级优先级的进程进入队列时，或者当前进程时间片用完时

        - ![d22b9b7379d33f230dba614accecc2c4.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-ee7a579da553adff187a1d83426445d14826fd375cbf35b2022ac5eb4bade217.png)
    - 方式
        - ![344f0dfa0768b51e3c38228e0fbd1cae.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-5c8958ff0d1d128e582aec4d9f0d2e31428732cd212124de4d96806cec8847ad.png)
    - 过程
        - ![d8b98f36dbb1c82b3203ec6f9c593dbb.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-797fe8f0fbab92e2acc63415170053b83f67a63d06ce65b334152c53dd0bd8eb.png)
- 调度器和闲逛进程
    - 调度器
		- ![73457acbdf08d5723df612ffdbb2913e.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-ac3f71b1632de17a7cb3209889712ca759797d839c1c8a3c14e32976ca7ca917.png)
		- ![643cfa66e8711467ba51718755298f64.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-f280fc0bda0a5e7e9b58d4fa41c9fa91274a697ff2b8b27a598019da8cf9face.png)
		  - 排队器不用说，顾名思义就是之前的就绪进程加入就绪队列
		  - 分派器依据调度程序所选进程把CPU分配给对应的新进程
		  - 在对 CPU 进行切换时，会产生两对上下文切换操作：
			- 第一对：将当前进程上下文保存在 PCB 中，装入分派程序的上下文。
			- 第二对：移出分派程序的上下文，将新选进程的 CPU 现场信息装入 CPU 各个寄存器。
			 - 上下文切换的时候涉及大量的储存和取出指令，所以消耗会很大。现在已有硬件实现方法来减少其消耗：采用两组寄存器，一组供内核使用，一组供用户使用，这样上下文切换时只需改变指针。
    - ![75bc8ded0719d2823d548865fd3995a4.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-2874c49ca6d7e5cdca540a9a315cda944caed057ab7c23df06e198390d334554.png)
    - ![a0ae4a9613c20828279d414e17a820ea.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-ade89ac67a699dac591a0c46ee167be72cb61203e336d33e287398139e9ffbdc.png)
		- 用户级线程的切换在同一进程中进行，只需要少量的机器指令。内核级线程的切换需要完整的上下文切换，修改内存映像，使高速缓存失效，所以性能相对比较差。
    - ![3307ed25ac39a8261ebe887e4be00055.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-8781abf7647e2c048aa99450960f9839230ea35f944dd6b85f8083af992c0432.png)
- 调度算法的评价指标
    
    - CPU利用率
        - ![46678502c12144cf4ec4721b951fe367.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-c80d5968891f6bb388d405182ffb75b68e9b4c376fd2a986e41223e07738965a.png)
    - 系统吞吐量
        - ![6bb2634aa372623a0748e6a9a9ce368c.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-d84c9ba90d2bece776c1d6a6d7215057c3cbeeda2e6905e2906af2a5d3485570.png)
    - 周转时间
        - ![3fbb4c4ee5c7644035444412fe472950.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-fd35f9ea9bb8fc37b75074d35dcb60a55e6143b01a8085891646e285ab30ab9a.png)
    - 带权周转时间
        - ![3c348f656e01f3961829b4108cdcebd5.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-3079dadcee3dc045649afc537c902bbae30f699817aec42510cd7402e810b507.png)
    - 等待时间
        - ![3002a05fb5d0bc6120f74cb311a73c44.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-5b20df98290c6e47595669bb8f730809acb93fdcf8750994d807e92c8033479e.png)
    - 响应时间
        - ![69753cbf294e138e8b42be551d847781.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-50cfa8632b8b55ebb7573942c18d426aceaf92e338d0487080e088810e26734f.png)
- 各种策略
    
    - 先来先服务
		- 可以同时应用于作业调度和进程调度
        - ![0a46bdf2126ed8902167fb21f5179d41.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-20785c83a2a0736186552c4704af9f8a178d1c7805c0df347aed36a5136fed92.png)
		- 就是有利于CPU繁忙型作业，不适合IO型繁忙作业
    - 短作业优先
        - ![fb3e797a5ec69fbbce8d81a81f7fdb7e.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-1a363e5133f67f9233013cefb6c26867f8762618053a00263f870ecbbf1fadec.png)
		- 就是把时间最短的放进去运行，然后再选运行时间最短的放进去。当它是抢占式的版本（即最短剩余时间优先算法）时，比如说，当前最短的时间比新进来的运行时间要长，那这个新进来的就先运行。
    - 高响应优先
        - ![530846a47ed730a89abf49aa2b9ca5cb.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-9d2c19cd96d58cafa0fe200518556c4cff2bfb4c48df2e4869d72a34ff943533.png)
		   
		- 它的本质上是先来先做和短时间的结合
		- 响应比所展示的是已经等待的时间比上要求服务的时间
		- 就我个人理解而言，长任务在这种情况下会吃亏，但会因为等待时间的增加而增加，所以不会使得长作业没有办法工作
	- 时间片轮转
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-ef513fc07f12f959fa5c2fdd4fbefd5ca5f2e653dd8047e5e2321111c7d9dfff.png)
		- 就是不断地去对就绪队列的队头分配一个时间片的 CPU若该进程没有在这个时间片内执行结束，就会重新回到就绪队列的队尾。或者产生阻塞 IO 等情况，需执行对应的处理。
		- 时间片的大小应当适当，它的选择因素往往由响应时间、就绪队列中的进程数目和系统的处理能力所决定。
		- 当时间片过大时，会退化成先来先服务调度算法；若时间片很小，则 CPU 频繁切换，使 CPU 开销增大。
		- 时钟中断很重要，实现原理
	 
	- 优先级调度算法
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e97ee9a36a27e2a06cee0b7e262327b3954f25a5bb839399e3043d1b4676d0b6.png)
		- 根据是否为抢占性的调度算法，可分为两种：

			1. 非抢占式优先级调度算法：即使有一个优先级更高的进程进入就绪队列，仍让正在运行的进程继续运行，直到当前进程让出 CPU 时，才会将 CPU 分给就绪队列中优先级最高的进程。
			1. 抢占式优先级调度算法：与非抢占式相反，当优先级更高的进程进入就绪队列时，立刻停止正在运行的进程，将 CPU 分配给优先级更高的进程。
		 
		- 进程创建后优先级是否可以改变？可将进程优先级分为以下两种：

			1. 静态优先级：
			优先级是在创建进程时确定的，且在进程运行中保持不变。优点是简单易行，系统开销小；缺点是不够精确，可能出现优先级低的进程长期得不到调度的情况。
			
			2. 动态优先级：
			创建进程时，先赋予进程一个优先级，但优先级会随着进程的推进等待时间增加而改变，以获得更好的性能。

				- 一般来说，优先级的设置可以按照以下原则：
					1. 系统进程 > 用户进程：系统进程作为系统的管理者，理应拥有更高的优先级。
					2. 交互型进程 > 非交互型进程。交互型进程更加需要反应时间更短，所以优先级应当更高
					3. I/O 型进程 > 计算型进程。计算型进程不断切换 CPU 会导致 CPU 开销比较大，它需要的时间片长度更高。而 IO 型进程不需要连续的时间片，所以 IO 型进程优先级较高。
	- 多级队列调度算法
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e7f687d92cf4250dc71d8898915b0e37d1d2f6c525191ac6d80823b01cde5157.png)
		- 算法在系统中设置多个就绪队列，将不同性质或类型的进程分配到不同的就绪队列，使得每个队列可以实施不同的调度算法。因此，系统可以针对不同用户的需求提供多种调度策略。同一种队列中的进程可以设置不同的优先级，不同的队列本身也可以设置不同的优先级。
		- 比如说，在多CPU系统中，可以把每个CPU设置成一个单独的就绪序列
	- 多级反馈调度算法
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-68a9d57ea58eba124b448f684da07a7db3d8171c5ca1fdd73a0284207f7c45bb.png)
		- 具体的实现思想
			- 首先，设置多个就绪队列，并且为每一个队列赋予不同的优先级。例如，第一级队列优先级最高，最低级队列优先级最低。例如，第一级对列级最高最低级的优先级最最低
			- 赋予各个队列进程运行时间片的大小都不同。在优先级越高的队列中，每个进程的时间片就越小。例如，第 I+1 级队列的时间片要比第 I 级队列的时间片长一倍。
				 >这样设计的目的是让交互任务响应更快，同时让长计算任务少花时间在上下文切换上。
调度器事先不知道一个进程是用一点 CPU 就去等 IO，还是要连续算很久，所以先把它放到高优先级队列中，给一段时间试跑，只需要一点 CPU 的进程就可以快速推进。连续计算进程用完整时间片就会降级，把高优先级队列的运行机会让给后面的进程。等到这些长计算进程进入了低优先级队列，就给它们更长的时间片，这样它们轮到的时候可以多算一会儿，减少频繁切换的开销。
	 
		 	- 每个队列都采用 FCFS 算法。新进程进入内存后，先把它放到第一级队列的末尾，按照 FCFS 原则等待调度。当轮到该进程执行时：
				- 若能在该时间片内完成，便可撤离系统；
				- 若在一个时间片内尚未完成，就调到第二级队列的末尾等待调度。
				- 以此类推，当进程被降到最低层队列后，在最低层队列采用时间片轮转的方式运行。
				 
			- 这样做的优点是：
				- 对于终端型作业用户来说，就是短作业优先。也就是强交互
				- 对于短批处理作业用户来说，周转时间较短。
				- 对于长批处理作业用户来说，经过前面几个队列得到部分执行，不会长期得不到处理。
			 
- 基于公平原则的调度算法
	- 保证调度算法	
		- 保证调度算法向用户做出明确的性能保证，而非优先运行保证。一种实际且很容易实现的保证是：若系统中有 N 个用户登录，则每个用户都能保证获得 1/N 的 CPU 时间。类似地，也可以换成进程等
		- 为了实现保证调度算法，系统必须有以下功能：
			1. 跟踪各个进程自创建以来已获得多少 CPU 时间。
			2. 计算各个进程应获 CPU 时间，即自创建以来的时间除以 N。
			3. 计算各个进程真正获得 CPU 时间和应获 CPU 时间之比。
			4. 调度比例最小的进程持续进行，直到该进程的比例超过最接近它的进程的比例为止。
		 
	- 公平分享调度算法
		- 进程公平不等于用户公平。如果用户拥有的进程数不同，那么采用 RR 制度对进程很公平，但是对用户有可能不公平。公平分享调度算法保证所有用户都能获得相同的 CPU 时间。这里其实不是很重要，因为 OS 并不是面向用户的，至少学的 408 不是。
- 单处理机调度
	- 指的是单个CPU的处理机调度
 
- 多处理机调度
	- 多处理机系统分为两种：

		1.第一种是非对称多处理机。大多数采用主从式操作系统，内核驻留在主机上，而从机只运行用户程序，进程调度由主机负责。这种分配方式实现简单，缺点是主机太忙，容易成为系统瓶颈。
		- 运行思路就是：当从机空闲的时候，就向主机发送一个所求进程的信号。主机中有一个就绪队列，只要队列不空的话，就取出下一个进程分配给从机
	 
		2. 第二种就是对称处理机，所有处理机都是相同的，由调度程序将任何一个进程分配给任何一个 CPU。这里主要讨论对称多处理机
	  
	- 单处理机多处理机对比
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-67c965c5d591275ca976fb6d6b0fce1b55c8184e000745dcc105d2c91c5175e3.png)

	- 负载均衡处理机亲和性
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-78b1cd9fed038fa20c0f944ad7fb3f80bfb84a195c3b9cf60a95d7475353c80e.png)
		- 但是，负载平衡通常会抵消处理机亲和带来的好处

	- 方案一：公共就绪序列
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-117db8d7cc5367c235356db4ec8d5d654a9520bbafc0388d9c7dddecfb09a965.png)

	- 方案二：私有就绪队列
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-69a2f42c06adcd154f0cc13f890d970cbd76530112d2d266268e40371c0be014.png)
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e44bbb593c6aa322452d4f0cd39fb1ecbd53cc2eb9164283b99c4734ac327bcf.png)


## 同步与互斥
### 临界资源 or 临界区
- 一次仅允许一个进程使用的资源叫临界资源，许多物理设备都属于此类，比如说打印机或者一些变量数据等
- 对于临界资源的访问必须互斥地进行。在每个进程中访问临界资源的代码称作临界区
	- 临界区分为4个部分，分别为进入区、临界区、退出区和剩余区
		- 进入区：作用是检查是否可以进入临界区。如果能进入的话，就设置正在访问临界区的标志，以防止其他进程同时进入临界区
		- 临界区：进程中访问临界资源的那段代码，也称临界段
		- 退出区：将正在访问临界区的标志清除
		- 剩余区：代码中其他剩余的部分
### 进程同步 
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e736a0b277e2de6d08589cd659f2af56872d16d3a176451ce3d3ce310fe33cb9.png)
	- 同步也叫直接制约关系，是指为了完成某任务建立的多个进程，因为需要协调它们的次序、等待传递消息所产生的关系。同步关系源于进程之间的相互合作。
	- 同步机制应该遵循以下原则：
		1. 空闲让进：临界区空闲时，可以允许一个请求进入临界区的进程立即进入临界区。
		1. 忙着等待：已经有进程进入临界区时，其他的进程必须等待。
		1. 有限等待：对于请求访问的进程，必须能保证在有限时间内进入临界区。
		1. 让权等待：当进程不能进入临界区时，应该立刻释放处理器，防止进程忙等待。

### 进程互斥 and 临界资源
- 互斥，也称间接制约关系。当一个进程进入临界区使用资源时，另一个进程必须等待；当占用临界资源的进程退出临界区时，另一个进程才允许访问
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e6f47f294e61c7c147e19da41430dac9c7d73ba8d5fb9612d5db116419d2a91f.png)

- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-f81c6502417401df349d15ec549ca55fb94eceb09877399b6c300233fbf0cef5.png)

- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-dfd5fc1ebc8749f86024bdb07810d5694c3f049a84102173b4de40e7adb0125b.png)

- 小总结![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-46d72fa8ba6949f0d7c84f9cf79cfed14942f1b9f17ef6ff2ff805b0f84b9b8a.png)
### 实现临界区互斥的基本方法
#### 软件实现方法 
- 单标志法
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-9468e5c14c4d99b5a072eb4e7ea0ab9156221b05e379562e903ff69a2ba80f0e.png)

	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-6a61fe0d866809781ed079992b774115036ec9d03822fb14d78dad02bb5fcb5c.png)
	- 也就是说，必须得是交替进入临界区才可以。如果不进入临界区的话，就无法进入退出队列，就违背了空闲让进原则
	- 再解释一下出现问题的情况：两个进程都在这个临界区，当一个进程使用完之后，就会把权限交给另一个进程。但是如果另一个进程已经不打算进入临界区，也就是不交替使用，那么当前等待对方进入的进程也会停止
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-9bbaede5db54185bf21aa4ac42bddb2c6957464a75d6ab908d8e311a0b841d30.png)
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-eb2e0ab9e6818272b8f3f5af9bebc6d0df9f5efa92819319cf47801d2195f738.png)
- 双标志先检验法 
	- 简单来说，就是设置一个布尔数组用来控制是否进入临界区的意愿。
	- 在进入临界区前，先检查对方是否想进入临界区：如果想（即该布尔数组为真），则等待；否则，将该布尔数组设置为真后再进入临界区。当退出临界区时，把该布尔数组设置为否。
	- 但是如果假设有两个进程：第一个进程先检测对方bool是否为真，当对方bool为假时，它进入。但是，在这个进程把当前布尔数组变成真之前，第二个进程查询对方的数组bool是否为真，导致两个进程同时进入临界区，违背了“忙则等待”原则
	- 参考上面的代码
 
- 双标志后验检测法
	- 参考上面的代码，交换设定和判断的顺序
	- 但是如果按照 1、2、3、4，也就是：1 进程先设置为真，2 进程设置为真，1 进程判断对方是否为真，2 进程判断是否为真，则会直接卡死在进入区，也就是违背了空闲让进原则。

- Peterson算法
	- 也就是结合了单标志法和双标志检验法的方法 
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-3d2a363798812e67051c21a5b8f9f06211b70570032e2e3cbae951629a9e6353.png)
	- 首先，利用布尔数组解决了互斥访问问题。然后，利用 turn 变量解决了饥饿问题。
	- 每个进程进入临界区之前，先设置自己的布尔标志，再设置允许进入的 turn 标志，之后再检测对方的布尔标志和 turn 标志，以保证双方同时要求进入临界区时，只允许一个进程进入
	- 思考一个最极端的情况，也就是两个布尔值都为 1，但是 turn 值不可能同时为 1 和 0，所以解决了前三个原则


#### 硬件实现方法
- 中断屏蔽方法
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e8167cebbaaae9bf7db4c21c4aa1d3a0b449dc4bb58777cebc53716e1b44bf07.png)
	- 因为进程的切换需要中断，所以只要关掉中断，就可以让它无法去切换进程
	-  图片里说不适用多处理机，是因为你只能在当前的 CPU 里执行关中断，不能防止其他进程在其他的 CPU 上执行相同的临界区代码
	-  并且不适合CPU交替执行程序的能力，会导致系统效率降低
- 硬件指令方法TestAndSet
	- 详情可以看图片里的代码，在这个函数里，使用 old 变量来存放 lock 锁的旧值。无论是否已经加锁，都把这个锁设置为 true，然后返回锁的旧值。
	- 再去看 TS 实现互斥的过程：如果锁为 false，则表示没有任何进程在临界区，可以直接进入，并且把锁设置成 true，关闭临界资源。如果锁为 true，则表示有进程在临界区，需循环等待。直到上一个进程运行到退出区，执行释放锁之后，一直在循环检查的进程就可以进入了。
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-a2ffa68acc951d89058fd7db05af78bab7ce1050f91fc90e4aa3b1c6e39009f5.png)
- swap命令
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-1a56692efc14ef35fc76c24e63aa21d80b405e80d1a41cc05a84b3839f2ce7ac.png)
	- 首先，为每个临界资源设置一个共享布尔变量锁，初值为 false。在每个进程中，再设置一个局部布尔变量 key，初值为 true，用于和锁交换消息。
	- 从逻辑上来看，它们并无太大区别当一个进程在退出的时候，会把锁定义成false当一个经常在禁牧区的时候，会先定义一个变量 old 等于 true。当 old=true 的时候，交换 old 和锁的值。
	- 它的进入区逻辑就是不断地交换 old 和锁的值。当 old 被交换到 false 的时候，就说明该进程已经退出了上一个进程，所以继续把锁挂上之后，当前进程进入这个临界区。
- 小总结
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-4be9415ac42b34c1e7fe7677a7614862b1edf6a45ac031ec9ab346e02fc2b4c4.png)
	- 需要注意的是，硬件指令实现互斥的优点是：
		1. 简单易验证正确性；
		1. 适用于任意数量的进程；
		1. 支持多处理器系统；
		1. 支持系统中有多个临界区，只需要为每一个临界区设置一个布尔变量。

	- 缺点是：
		1. 等待进入临界区会占用 CPU 执行微循环，不能实现让权等待；
		1. 从等待进程中随机选择一个进程进入临界区，有可能会导致饥饿现象。

#### 互斥锁
- 互斥锁
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-a9405355dd8e70db17de0268faf81a159cd56ac076f42bdf13e6f0f30fb8614b.png)
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-2e5f56478a8dc3c158686d53d57729186bae0ee0e805ee401af546ccd8c4cf01.png)
	- 使用 acquire 函数获得锁，在退出临界区的时候调用 release 函数释放锁。每个锁都有一个布尔变量 available，表示锁是否可用。如果锁是可用的，调用 acquire 就会成功，且锁不可再用；当一个程序获得不可用的锁时会阻塞，直到锁释放。

	- 主要缺点是盲等待，也就是一直调用 acquire，那么当多个进程使用一个 CPU 的时候，就浪费了 CPU 的周期。因此，互斥锁常用于多处理器系统，一个线程可以在另一个处理器上旋转，而不影响其他线程的执行。

	- 一个线程可以在另一个处理器上旋转，而不影响其他线程的执行。自旋锁的优点是在等待锁期间没有上下文切换，若上锁的时间较短，则等待代价不高。但是一眼看出来是很拉跨的锁啦

#### 信号量机制
- 信号量
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-22d9714689580af0907c13ce148619d0c577110d3b7021980d8ab56679bf19bc.png)
		- 图里很详细了

	- 整型信号量
		- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-463136bd0236ca1b928bbc8919bb378bf128d1e35e43a1b17bd380b76a73ab61.png)
		- 只能由3个函数操作：初始化还有PV操作 P对应wait V对应signal
	- 记录型信号量
	- 详细观看图片的代码
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-42c6ae5c6fd3af284fcdc61feba4ad1dc459dda8345d32cb9c3f107f4b64e1da.png)
		- 其中的 P 操作就是：当需调用 P 操作时，使这个value减 1，然后判断当前是否小于 0。如果小于 0，就说明当前没有这个值，就把该进程放到阻塞进程队列，等待 V 操作唤醒
		- 那么对于 V 操作来说，使这个value值加 1，然后判断是否小于等于 0。当小于等于 0 时，就说明阻塞队列里还有进程，就唤醒一个进程。

#### 利用信号量实现进程

- 实现互斥
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-fc229b8d9b79b3729ab15dd100025655cb235032d19d7195f76e52ffce5a5ed4.png)
	- 简单来说，就是为每一个资源设置一个互斥信号量 S，其初值为 1（这里的初值指的是可用资源数所以也不一定就是1），然后将各个进程访问该资源的临界区置于 PV 操作之间。这样，每个进程在访问资源进入临界区之前，都需要对 S 进行 P 操作；完成访问之后，要对 S 进行 V 操作。
- 实现同步
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-5aea344f53423cb76103eaa5ea02700f1288d1bb80043f0dd8f8d41d6b772dea.png)
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-362849c598f18e36d617c125daf75e54d70cf3f4b7b6ca128246f414e74c1d77.png)
	- 代码可以一看
	- 进程之间的并行会存在异步性，所以不能确定它们的执行顺序。假设有两个进程，其中进程 2 需要使用进程 1 的运行结果，则必须保证进程 2 在需要进程 1 结果的语句，要在进程 1 输出之后再执行。

	- 为了实现这种同步关系，可以设置一个同步信号量 S，初始化初值为 0：
		1. 在进程 1 中对 S 执行 V 操作，使其值加 1。
		1. 进程 2 对 S 执行 P 操作，使其等待进程 1 在 V 操作执行之后再进行执行。
	 
- 实现前驱关系

	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-e62f523f78770bae043b1004829de47815d65a7a23f3a9c770187c42a85704a2.png)
	- 可以在代码里这样去思考：如果一个进程作为其他进程的前驱（比如进程 1 作为进程 2 和进程 3 的前驱），就可以在进程1的退出区里面写 Va12, Va13，来表示执行到这里时该进程结束，以此类推。如果进程 2 需要进程 1，就需要在临界区里写 pa12。
 
- 分析的步骤
1. 关系分析：找出问题中的关系数，并且分析它们同步和互斥的关系，将同步、互斥、前驱关系按照以上例子改写。
2. 整理思路：找出解决问题的关键点，并且根据做过的题目来找求解思路；根据进程的操作流程确定 PV 操作的大致顺序。
3. 设置信号量：根据以上两步设置需要的信号量，确定初值，完善管理。
- 小总结
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-a1dad8a9a905b75084f67161aad3330d90cc618b4eda94861cf222422942f7d6.png)

#### 经典同步问题
- 生产者-消费者问题
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-d637a83a839ab32b54857e0807a8cc3322c468dd1d53f8855a75e937da94c85f.png)
	- 这个题目首先要看它的核心，就是缓冲区。
	- 可以看到，缓冲区是临界资源，各进程必须互斥访问，所以就要用一个信号量去限制这个临界资源，保证只有一个进程去访问。
	- 然后再去看关系：
		- 只有缓冲区不满的时候，生产者才能把产品放入缓冲区，对应的就是一组 PV 操作（缓冲区 P，生产者 V），条件是缓冲区不满。
		- 同理可得，缓冲区 P，消费者 V，条件是缓冲区不空。

		- 所以一共需要 3 个信号量：一个表示不空，一个表示不满，还有一个用于保持互斥访问。
	 
	- 代码中的semaphore意思就是信号量设置
	- 这里我就非常好奇，他这个代码原来是 P 和 V，其实是当做已经实现好的信号量操作直接调用就可以啊，不需要你去想具体的 values 值怎么变化
	- 实现互斥的P一定要在实现同步的P的前面
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-7814c4096dc5e67fb7cfe0cd06a1ea9e73f851030dd0cb51069a062e7c6f3efa.png)

	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-158f5884d077f1b8e21a9f59756a60a6da34a3c75fca737638f30e105f757d9b.png)



- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b88357c3d5ddcbde2df99ae0f79285d92807fe31ba9c53a8acee3f79ffdb6aa2.png)
自己写代码尝试一下吧==
>思路是产生四组关系：
一是盘子和爸爸妈妈的关系。盘子必须是空的才能放，所以这里其实存在一个点：盘子的互斥和盘子只能放一个，实际上条件是重合的，作为一个信号量。
二是父亲是儿子的先驱，母亲是女儿的先驱，各成立一组 PV。
由此，一共设置 3 个变量。

```c++
semaphore table=0,apple=0,orange=0;
son(){
	while(true)
	p(apple);
	v(plant);
}
father(){
	while(true)
	p(table);
	v(apple);
}
daughter(){
	while(true)
	p(orange);
	v(plant);
}
mother(){
	while(true)
	p(table);
	v(orange);
}
```
- 答案
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-c66615853d46fdece7f7cd38dce031374efe3ff9bc25afe45b46beba7dd46524.png)

#### 经典同步问题
- 对于这个信号量的初始化其实表示的是状态
- 生产者-消费者问题
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-d637a83a839ab32b54857e0807a8cc3322c468dd1d53f8855a75e937da94c85f.png)
	- 这个题目首先要看它的核心，就是缓冲区。
	- 可以看到，缓冲区是临界资源，各进程必须互斥访问，所以就要用一个信号量去限制这个临界资源，保证只有一个进程去访问。
	- 然后再去看关系：
		- 只有缓冲区不满的时候，生产者才能把产品放入缓冲区，对应的就是一组 PV 操作（缓冲区 P，生产者 V），条件是缓冲区不满。
		- 同理可得，缓冲区 P，消费者 V，条件是缓冲区不空。

		- 所以一共需要 3 个信号量：一个表示不空，一个表示不满，还有一个用于保持互斥访问。
	 
	- 代码中的semaphore意思就是信号量设置
	- 这里我就非常好奇，他这个代码原来是 P 和 V，其实是当做已经实现好的信号量操作直接调用就可以啊，不需要你去想具体的 values 值怎么变化
	- 实现互斥的P一定要在实现同步的P的前面
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-7814c4096dc5e67fb7cfe0cd06a1ea9e73f851030dd0cb51069a062e7c6f3efa.png)

	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-158f5884d077f1b8e21a9f59756a60a6da34a3c75fca737638f30e105f757d9b.png)



- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b88357c3d5ddcbde2df99ae0f79285d92807fe31ba9c53a8acee3f79ffdb6aa2.png)
自己写代码尝试一下吧==
>思路是产生四组关系：
一是盘子和爸爸妈妈的关系。盘子必须是空的才能放，所以这里其实存在一个点：盘子的互斥和盘子只能放一个，实际上条件是重合的，作为一个信号量。
二是父亲是儿子的先驱，母亲是女儿的先驱，各成立一组 PV。
由此，一共设置 3 个变量。

```c++
semaphore table=2,apple=0,orange=0;
son(){
	while(true)
	p(apple);
	v(table);
}
father(){
	while(true)
	p(table);
	v(apple);
}
daughter(){
	while(true)
	p(orange);
	v(plant);
}
mother(){
	while(true)
	p(table);
	v(orange);
}
```
- 答案
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-c66615853d46fdece7f7cd38dce031374efe3ff9bc25afe45b46beba7dd46524.png)
 
- 读者写者问题
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-21690f17f0b6f39b84454fed1174f10b37e908f511694e141aeda9e23dfa9797.png)
	- 这个问题首先要想到，如何去约束每一个 PV 操作。对于写者来说，写操作与任何其他操作都是互斥的（包括与自己也是互斥的），所以只需要对文件区有一个信号量就可以了。对于读者来说，读者首先是与写者互斥的，而与读者本身是并行的。因此，它的约束就是：既要与写者互斥地去阅读文件，同时还需要通过 PV 操作来保证与读者并行。
开始写代码
```c
int count=0; semaphore rw=1,count_sil=1;
writer(){
	while(true){
		P(rw);
		写文件;
		V(rw);
	}
}
reader(){
	while(true){
		P(count_sil);
		count++;
		if(count==0) P(rw);		
		V(count_sil);
		读文件;
		P(count_sil);
		count--;
		if(count==0) V(rw);
		V(count_sil);
	}
}
```
- 变种
	- 那么如果实现读者优先呢
 
```c
int count=0; semaphore rw=1,count_sil=1,w=1;
writer(){
	while(true){
		P(w);
		P(rw);
		写文件;
		V(rw);
		V(w);
	}
}
reader(){
	while(true){
		P(w);
		P(count_sil);
		count++;
		if(count==0) P(rw);		
		V(count_sil);
		V(w);
		读文件;
		P(count_sil);
		count--;
		if(count==0) V(rw);
		V(count_sil);
	}
}
```
- 这个是假的 优先 ，实际上抢占式的也可以写出来 也不是很复杂 ，我的思想里就是加一个优先就可以了
- 哲学家进餐问题
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-10f223b0a9422673da0859d0184b349792e031eaadcf371804a5aa457b8df0e1.png)
	- 这道题首先使用数组来维护筷子，使用数组信号量去维护筷子数量。考虑到如果 5 个人同时拿起 5 根筷子的话，就会导致死锁，也就是说最多只能有 4 个人去拿起筷子。因此，需要创建一个新的变量，用这个变量来维护最大可拿起筷子的人数。

上代码
```c++
semaphroe kuaizi[5]={1}; max_person=4;
ph(){
	while(true){
		P(max_person);
		p(fork(i));
		p(fork((i+1)%5));
		进餐;
		v(fork((i+1)%5));
		v(fork(i));
		v(max_person);
	}
}
```
- 王道code
	- ![7c146daf30cbb11867d02e41f51cd0c4.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-40122d7503a4849720ad0e39604d3b2ed04655ac4c33c51e7183cd9293d07a57.png)

#### 管程
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-1d8b78aa982c9ff1c8c2370675d94032bcfeb366cafc64f9e667d22fd8409f82.png)
	- 简单来说，组成包括：
		1. 名字
		1. 共享数据结构的说明
		1. 方法操作函数
		1. 初始化init
	>这不就是一个类吗
	
	-好吧，这个性质就更像类了。管程对共享资源的操作是封装的，每次仅允许一个进程进入管程，以实现进程互斥
	- 管程有一个概念叫条件变量，指的是如果有一个进程进入管程之后被阻塞，会根据这个阻塞原因进入一个等待队列，这个等待队列的名字就叫做条件变量()
	>这样理解没错吧 但愿
	
	- 对于条件变量，只能进行两种操作，即 wait 和 signal
		- x.wait()不满足x条件时候插入条件等待队列给其他进程让路
		- x.signal()唤醒一个x条件的进程
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-88c0074a67be0e7f4667858a42f48043708dfe2cdb34d7b755c3ccb8968322f6.png)
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b2eeddaaa10894a0c51c2db5a51c818b4bd28158a0691bba472950b9247afe22.png)
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b0e4f9ae112d064719b7b4745fd27012a352070ab93ce85f245379794d587ef9.png)

#### 死锁
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-14e55dbd125aedbc6bc851e54ce9653cd4acba8ac231852fb7d0b4b319d68a88.png)
	- 也就是说，死锁必然是处于阻塞态。其实图里面都说得很清楚了：死锁、饥饿和死循环
	- 死锁产生的原因主要有：

1. 系统资源的竞争：
系统拥有的不可剥夺资源数量不足以满足多个进程运行的需要，导致死锁。对于可剥夺资源的竞争是不会产生死锁的。

2. 进程推进的顺序非法：
	- 请求和释放资源的顺序不当也会导致死锁。例如：P1、P2 占有了资源 R1、R2，而 P1 申请 R2，P2 申请 R1 的时候，两者都会因为资源被占用而阻塞，导致死锁。
	- 信号量的使用不当也会导致死锁。 进程间彼此相互发来的消息也会使得这些消息无法继续向前传递。比如进程 A 等待进程 B 发的消息，进程 B 又等待进程 A 发的消息。可以看出，这不是因为竞争同一资源，而是因为等待导致死锁。
- 产生死锁的必要条件
	- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-b8bd7b98be4aad581ac1f0072ba72adee437970230751b5a208c570aa446449e.png)
	1. 互斥条件：进程所要求分配的资源进行排他性使用。
	2. 不可剥夺条件：进程所获得资源不可以被强行夺走。
	3. 请求并保持条件：进程已经保持了至少一个资源，但又提出了新的资源要求，而该资源已被其他进程占有。此时请求阻塞，但对自己已获得的资源保持不放。
	4. 循环等待条件：存在一种进程资源的循环等待链，链中的每个进程已获得资源，同时被链中的下一个进程所请求，即处于一个等待态的进程集合。
		- 这里需要注意，满足第四条条件的时候，一定是因为同类资源的资源数等于 1。如果它大于 1，那它就不一定死锁了
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-d26cb3839a67bafea2f2afa4a0731d3ad664bd3cddd8a71a822a0ecd859a19a5.png)
	- 图里已经说很清楚了：

	1. 死锁的预防：设定某些限制条件破坏死锁的四个必要条件之中的一个或几个。
	2. 避免死锁：在资源分配过程中用某种方法阻止系统进入不安全状态。
	3. 死锁的检验及解除：无需采用任何限制性措施，允许产生死锁。通过系统的检测机构及时检测出死锁发生，然后采取某种措施解除死锁。
	
	其中：
	- 死锁预防的优点是适合处理突发式进程，处理的进程不必进行剥夺；缺点是效率低，初始化时间长，剥夺次数过多，不便申请资源。
	- 死锁避免的优点是不必进行剥夺；缺点是必须知道未来的资源需求，进程不能长时间阻塞。
	- 死锁检测的优点是不延长进程的初始化时间，允许对死锁进行处理；缺点是通过剥夺解除死锁会造成损失。

下面讲的是三种方法的实际执行
- 死锁预防
	- 破坏互斥条件：若将只能互斥使用的资源改为允许共享使用，则系统不会进入死锁状态。但是这种方法过于扯淡啊，因为并不是所有的资源都能共享使用，而且它并不安全，可能会产生冲突。
	- 破坏不可剥夺条件：当一个已经保持了某个不可剥夺资源的进程，请求新的资源而得不到满足时，它必须释放已经保存的所有资源，等到需要的时候再重新执行申请。这就意味着已经占有的资源会被暂时释放，从而破坏了不可剥夺条件。在现实实现中比较复杂，因为释放资源可能造成前面的工作失效。所以，这种方法常用于易于保存和恢复的资源（如 CPU 寄存器或内存资源），一般不能用于打印机之类的设备，否则不仅会增加系统开销，还会降低系统的吞吐量。
	- 三、破坏请求并保持条件

		- 方法 1：采用预先的静态分配法：即进程在运行前一次性申请其所需要的全部资源，在资源未满足之前不让其投入运行。在进程的运行期间，不会再提出资源请求，从而破坏了请求条件；在等待时，进程不占有任何资源，从而破坏了保持条件。
		- 方法 2：允许进程只获得初期所需的资源后便可以运行，进程在运行过程中，需逐步释放已分配给自己且使用完毕的全部资源之后，才可以申请新的资源。

		- 方法 1 的优缺点：实现简单，但是系统资源容易被浪费（有些资源仅在运行初期或快结束的时候使用），且可能会导致饥饿现象（由于个别资源长期被其他进程占用，导致等待该资源的进程迟迟不能开始运行）。
	 
- 死锁避免
	- 并不是限制破坏死锁的必要条件，而是去分析分配资源是否会带来死锁风险。如果不带来的话，才会为其分配资源，对于系统来说性能是比较好的
	- 系统安全状态：在避免死锁的办法中，允许动态地申请资源，但在系统分配之前，应该先计算安全性。如果会导致进入不安全状态，则让进程等待。
	- 所谓安全状态，是指系统能按照某种进程推进顺序，为每一个进程分配所需的资源，直至满足每个进程对资源的最大需求，使其能正常完成。此时称推进顺序 P1, P2, ..., PN 为安全序列。若系统找不到安全序列，则处于不安全状态。
	- **银行家算法**的思想是将操作系统视为银行家，将管理资源视为银行，将进程视为客户，请求资源相当于向银行家贷款。进程运行时，先声明对各种资源的最大需求量，其数量不超过系统的资源总量。在进程申请资源时，系统必须先确定是否有足够的资源分配给该进程。如果有，再进一步试探：将这些资源分给进程后，是否会使系统进入不安全状态。若不会，则将资源分配给它；否则，让进程等待。
 
- 死锁检测与解除
	- 死锁检测只需要检测某个时段是否发生死锁，不需要知道整个生命周期的资源请求，只需要知道对应的资源请求就行
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-1e92ce69539d9bdcb9550c4ac46daa330bda5756d3c574df15d1978d9e1a044f.png)
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-59ed4263efbfefaed5ed5ae5d05b32e61b58561db2aa8de35609df0fc1fa9c47.png)
- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-21e295cd93c2caea94b7f291866fcd49ede1a07d96c7e12c6689eb4157704a5e.png)

- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-251e9b546776f3844bd0f9c5dd116d0215636a27fbf51e509a6e6c393ae73003.png)

- ![](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-399625a83b15d9f363e799c544987d7021c3a9bc5027668030479165c2d2aeeb.png)



- - -
## 做题补充
- 进程有一个叫做“失去封闭性”，意味着进程的执行结果和执行速度有关，使得进程的执行具有不可再现性
- 并不是每一种信号都可以由用户自定义，9号信号就是两类特殊的信号，它们的默认行为无法被用户的自定义信号处理函数修改。它们的默认行为无法被用户的自定义信号处理函数修改
- 用户级线程其实不能把它视作一个线程。用户级线程是在用户态下管理的，也就是说，它以及相关的线程库等的切换操作都不会影响到 OS，不需要内核态去管理对于各种调度来说，最基本的应该是内核态线程
- 补充知识点：临界区指的是进程中访问共享资源的代码区域
- 进程上下文：进程上下文保存主要就是以下这些内容：从哪条指令继续、寄存器原来有什么、占用到了哪里。这就是它的运行现场。
- 甘特图，用时间轴来画出来进程运行过程，用于做计算很好用
	- ![5cd887cf6128fbd4d8dc61f6d4569239.png](/images/articles/import-408-bi-ji-os-di-er-zhang-jin-cheng-yu-xian--4559a92f/img-0bc73d09c70c600a43d59b6a41949697852e752f0487d4bb01a26a50bbf9c111.png)
	- 对于类似于 IO work 3 设备的这种题目，画甘特图可以把设备列成y轴
 
- 注意多级反馈队列的核心是多机调度+优先级调度+动态迁移 选不选择RR由设定设定
- 可重入的程序代码：可以多次重复使用的代码，不会因为其他进程的使用影响的代码
